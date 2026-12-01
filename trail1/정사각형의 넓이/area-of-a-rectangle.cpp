#include <bits/stdc++.h>
using namespace std;

int main() {
    int N;
    cin >> N;
    int area = N * N;
    cout << area << endl;
    if(area < 5) cout << "tiny";
    return 0;
}