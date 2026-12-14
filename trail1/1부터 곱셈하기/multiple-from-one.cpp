#include <bits/stdc++.h>
using namespace std;

int main() {
    // Please write your code here.
    int N;
    cin >> N;
    int multiValue = 1;
    for(int i = 1; i <= 10; i++){
        multiValue *= i;
        if(multiValue >= N){
            cout << i;
            break;
        }
    }
    return 0;
}