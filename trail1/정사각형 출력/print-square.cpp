#include <iostream>
using namespace std;

int main() {
    int n;
    cin >> n;
    for(int i = 0, cnt = 1; i < n; i++){
        for(int j = 0; j < n; j++, cnt++) cout << cnt << " ";
        cout << endl;
    }
    return 0;
}